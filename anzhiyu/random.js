var posts=["article/codex-ru-men-yu-shi-yong/","article/hello-world/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };