const form = document.querySelector("#sample-form");
const result = document.querySelector("#form-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("fullName") || "").trim();
  const seat = String(data.get("seat") || "");

  // فقط یک بازخورد محلی؛ هیچ داده‌ای ارسال یا ذخیره نمی‌شود.
  result.textContent = `آزمایش با موفقیت انجام شد، ${name}. صندلی نمونه‌ی ${seat} انتخاب شد؛ رزروی ثبت نشده است.`;
});
