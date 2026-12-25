if (!sessionStorage.getItem('lang')) {
  sessionStorage.setItem('lang', '1');
  if (navigator.language.startsWith('ja')) {
    location.href = '/ja-jp/';
  } else {
    location.href = '/us-en/';
  }
}
