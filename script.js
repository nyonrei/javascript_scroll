// JavaScript
//console.log('Hello world!');

//実行する機能(一度表示したら動作を止める)
const show = (entries, obs) => {
    if (entries[0].isIntersecting){
      const keyframes = {
        opacity: [0, 1],
        translate: ['500px 0',0],
      }
      entries[0].target.animate(keyframes,600);

      //一度表示されたら止める
      obs.unobserve(entries[0].target);
    }
  };


//監視機能の設置
const observer = new IntersectionObserver(show);

//監視対象
observer.observe(document.querySelector('#img01'));

//実行する機能(一度表示したら動作を止める)
const show2 = (entries, obs) => {
    if (entries[1].isIntersecting){
      const keyframes = {
        opacity: [0, 1],
        translate: ['-500px 0',0],
      }
      entries[1].target.animate(keyframes,600);

      //一度表示されたら止める
      obs.unobserve(entries[1].target);
    }
  };


//監視機能の設置
const observer2 = new IntersectionObserver(show2);

//監視対象
observer.observe(document.querySelector('#img02'));

//実行する機能(一度表示したら動作を止める)
const show3 = (entries, obs) => {
    if (entries[2].isIntersecting){
      const keyframes = {
        opacity: [0, 1],
        translate: ['0 500px',0],
      }
      entries[2].target.animate(keyframes,600);

      //一度表示されたら止める
      obs.unobserve(entries[2].target);
    }
  };


//監視機能の設置
const observer3 = new IntersectionObserver(show3);

//監視対象
observer.observe(document.querySelector('#img03'));

//実行する機能(一度表示したら動作を止める)
const show4 = (entries, obs) => {
    if (entries[3].isIntersecting){
      const keyframes = {
        opacity: [0, 1],
        translate: ['0 -500px',0],
      }
      entries[3].target.animate(keyframes,600);

      //一度表示されたら止める
      obs.unobserve(entries[3].target);
    }
  };


//監視機能の設置
const observer4 = new IntersectionObserver(show4);

//監視対象
observer.observe(document.querySelector('#img04'));

//実行する機能(一度表示したら動作を止める)
const show5 = (entries, obs) => {
    if (entries[4].isIntersecting){
      const keyframes = {
        opacity: [0, 1],
        translate: ['200px 0',0],
      }
      entries[4].target.animate(keyframes,600);

      //一度表示されたら止める
      obs.unobserve(entries[4].target);
    }
  };


//監視機能の設置
const observer5 = new IntersectionObserver(show5);

//監視対象
observer.observe(document.querySelector('#img05'));
