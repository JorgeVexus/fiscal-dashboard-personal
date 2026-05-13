import { redirect } from "next/navigation";

export function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

export function toDate(value?: string) {
  return value ? new Date(`${value}T00:00:00`) : undefined;
}

export function actionRedirect(path: string) {
  redirect(path);
}
