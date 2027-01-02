export function shiftDay(date, amount) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount, 12);
}

export function weekStart(date) {
  return shiftDay(date, -((date.getDay() + 6) % 7));
}

export function dateKey(date) {
  const pad = number => String(number).padStart(2,"0");
  return date.getFullYear() + "-" + pad(date.getMonth()+1) + "-" + pad(date.getDate());
}
