function checkPassword() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('errorMessage');
  
  // 用户名和密码必须匹配
  if (username === 'Shixiyinuo' && password === 'message') {
    window.location.href = 'message.html';
  } else if (username === 'YangQR' && password === '20070309') {
    // 密码正确，跳转到礼物页面
    window.location.href = 'gift.html';
  } else {
    // 密码错误，根据用户名显示不同的错误信息
    if (username === 'YangQR') {
      errorMessage.textContent = '密码就是你的生日，蠢死了';
    } else if (username === 'Shixiyinuo') {
      errorMessage.textContent = '这是个彩蛋，密码别输错了';
    } else {
      errorMessage.textContent = '你是谁';
    }
    errorMessage.style.display = 'block';
  }
}