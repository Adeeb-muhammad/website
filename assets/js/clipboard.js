// One clipboard path for every module that copies text.
//
// The async Clipboard API is the happy path. When it is missing, or when a
// browser or permission blocks it, the textarea selection is the fallback the
// site has always shipped. Callers get a boolean so each can keep its own
// wording instead of this module knowing about link toasts or archive notices.

export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const field = document.createElement('textarea');
    field.value = text;
    field.style.cssText = 'position:fixed;opacity:0';
    document.body.append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    return copied === true;
  } catch {
    return false;
  }
}
