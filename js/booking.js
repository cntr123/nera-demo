/* Appointment form: checks the fields, then prepares a WhatsApp message.
   Nothing is stored or sent by this site; the visitor sends the message themselves. */
App.booking = (() => {
  const { site, $, $$, el, pick, t, toMinutes, toTime } = App;
  const RESUBMIT_DELAY = 4000;

  const form = $("#booking-form");
  const result = $("#form-result");
  const { name, phone, service, date, time, message } = form.elements;
  const submit = $('button[type="submit"]', form);

  let shownErrors = {};  // field name -> function returning the text in the current language
  let lastLink = null;

  /* ---------- Phone numbers ---------- */

  // Accepts 050 123 45 67, 50 123 45 67, +994 50 123 45 67 and foreign numbers with "+" or "00".
  // Returns "+994501234567" style, or null when the number cannot be complete.
  function normalisePhone(input) {
    const raw = input.trim();
    if (!/^[+\d\s().-]+$/.test(raw)) return null;
    const digits = raw.replace(/\D/g, "");

    const local =
      /^994\d{9}$/.test(digits) ? digits.slice(3) :
      /^00994\d{9}$/.test(digits) ? digits.slice(5) :
      !raw.startsWith("+") && /^0\d{9}$/.test(digits) ? digits.slice(1) :
      !raw.startsWith("+") && /^[1-9]\d{8}$/.test(digits) ? digits : null;
    if (local) return /^[1-9]/.test(local) ? `+994${local}` : null;

    const foreign = raw.startsWith("+") ? digits : digits.startsWith("00") ? digits.slice(2) : "";
    return /^[1-9]\d{7,14}$/.test(foreign) && !foreign.startsWith("994") ? `+${foreign}` : null;
  }

  // +994501234567 -> +994 50 123 45 67
  const formatPhone = (value) =>
    value.replace(/^\+994(\d{2})(\d{3})(\d{2})(\d{2})$/, "+994 $1 $2 $3 $4");

  /* ---------- Dates and times ---------- */

  // Times offered for a date: within opening hours, and still ahead if the date is today.
  function slotsFor(isoDate) {
    const hours = site.hours[App.weekday(isoDate)];
    if (!hours) return [];
    const now = App.salonNow();
    const earliest = isoDate === now.date ? toMinutes(now.time) : 0;
    const slots = [];
    for (let m = toMinutes(hours.open); m < toMinutes(hours.close); m += site.timeSlotMinutes) {
      if (m > earliest) slots.push(toTime(m));
    }
    return slots;
  }

  function fillTimes() {
    const previous = time.value;
    const slots = date.value ? slotsFor(date.value) : [];
    time.replaceChildren(
      el("option", { value: "" }, t("booking.anyTime")),
      ...slots.map((slot) => el("option", { value: slot }, slot))
    );
    time.value = slots.includes(previous) ? previous : "";
  }

  function formatDate(isoDate) {
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}, ${t(`days.${App.weekday(isoDate)}`)}`;
  }

  /* ---------- Validation ---------- */

  const checks = {
    name: () => (name.value.trim().length < 2 ? () => t("errors.name") : null),
    phone: () => {
      if (!phone.value.trim()) return () => t("errors.phoneMissing");
      return normalisePhone(phone.value) ? null : () => t("errors.phoneInvalid");
    },
    service: () => (service.value ? null : () => t("errors.service")),
    date: () => {
      const value = date.value;
      if (!value) return () => t("errors.dateMissing");
      if (value < App.salonNow().date) return () => t("errors.datePast");
      const day = App.weekday(value);
      if (!site.hours[day]) return () => t("errors.dateClosed", { day: t(`days.${day}`) });
      return slotsFor(value).length ? null : () => t("errors.dateTooLate");
    }
  };

  function showError(field, error) {
    if (error) shownErrors[field] = error;
    else delete shownErrors[field];
    form.elements[field].setAttribute("aria-invalid", String(Boolean(error)));
    $(`#e-${field}`).textContent = error ? error() : "";
  }

  const validateField = (field) => {
    const error = checks[field]();
    showError(field, error);
    return !error;
  };

  function validateAll() {
    const invalid = Object.keys(checks).filter((field) => !validateField(field));
    if (invalid.length) form.elements[invalid[0]].focus();
    return !invalid.length;
  }

  /* ---------- Message and submit ---------- */

  const serviceById = (id) =>
    site.services.flatMap((category) => category.items).find((item) => item.id === id);

  function buildMessage() {
    const item = serviceById(service.value);
    const line = (label, value) => (value ? `${t(`whatsapp.${label}`)}: ${value}` : null);
    return [
      t("whatsapp.greeting"),
      "",
      line("name", name.value.trim()),
      line("phone", formatPhone(normalisePhone(phone.value))),
      line("service", `${pick(item.name)} (${App.render.price(item)})`),
      line("date", formatDate(date.value)),
      line("time", time.value || t("booking.anyTime")),
      line("note", message.value.trim()),
      "",
      t("whatsapp.closing")
    ].filter((part) => part !== null).join("\n");
  }

  function showResult(state) {
    result.dataset.state = state;
    if (state === "error") result.replaceChildren(el("p", {}, t("errors.summary")));
    else if (state === "ready") {
      result.replaceChildren(
        el("p", {}, t("booking.ready")),
        el("a", { href: lastLink, target: "_blank", rel: "noopener" }, t("booking.reopen"))
      );
    } else result.replaceChildren();
  }

  function onSubmit(event) {
    event.preventDefault();
    if (submit.disabled) return;
    if (!validateAll()) return showResult("error");

    // A short pause stops a double tap from opening WhatsApp twice.
    submit.disabled = true;
    setTimeout(() => { submit.disabled = false; }, RESUBMIT_DELAY);

    lastLink = App.whatsapp.open(buildMessage());
    showResult(lastLink ? "ready" : "");
  }

  /* ---------- Language changes and setup ---------- */

  // Rebuilds translated options while keeping everything the visitor has entered.
  function translate() {
    const chosen = service.value;
    service.replaceChildren(
      el("option", { value: "" }, t("booking.servicePh")),
      ...site.services.map((category) =>
        el("optgroup", { label: pick(category.name) }, category.items.map((item) =>
          el("option", { value: item.id }, `${pick(item.name)}, ${App.render.price(item)}`))))
    );
    service.value = chosen;
    fillTimes();
    Object.entries(shownErrors).forEach(([field, error]) => showError(field, error));
    if (result.dataset.state) showResult(result.dataset.state);
  }

  function chooseService(id) {
    service.value = id;
    showError("service", null);
    return pick(serviceById(id).name);
  }

  function init() {
    date.min = App.salonNow().date;
    date.addEventListener("change", () => {
      fillTimes();
      if (date.value) validateField("date");
    });
    // After an error appears, it disappears as soon as the field is corrected.
    Object.keys(checks).forEach((field) => {
      form.elements[field].addEventListener("input", () => {
        if (!shownErrors[field]) return;
        validateField(field);
        if (!Object.keys(shownErrors).length) showResult("");
      });
    });
    form.addEventListener("submit", onSubmit);
  }

  return { init, translate, chooseService, normalisePhone };
})();
