// 前後端共用的 Email 格式驗證
const LOCAL = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const LABEL = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i;

/** 回傳錯誤訊息；格式正確則回傳 null */
export function validateEmail(input: string): string | null {
  const email = input.trim();
  if (!email) return "請輸入 Email";
  if (/\s/.test(email)) return "Email 不能包含空白";
  const parts = email.split("@");
  if (parts.length !== 2) return "Email 需包含一個「@」";
  const [local, domain] = parts;
  if (!local || !domain) return "Email 格式不正確";
  if (email.length > 254 || local.length > 64) return "Email 太長";
  if (!LOCAL.test(local)) return "「@」前面的內容格式不正確";
  const labels = domain.split(".");
  if (labels.length < 2) return "網域需包含「.」，例如 example.com";
  if (!labels.every((l) => l.length <= 63 && LABEL.test(l))) return "「@」後面的網域格式不正確";
  if (!/^[a-z]{2,}$/i.test(labels[labels.length - 1])) return "網域結尾不正確，例如 .com";
  return null;
}
