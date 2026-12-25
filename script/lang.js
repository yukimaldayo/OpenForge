if (!sessionStorage.getItem('lang') && !navigator.language.startsWith('ja')) {
  sessionStorage.setItem('lang', '1');
  location.href = '/ja-jp/';
  location.href = '/us-en/';
}
