const elems = document.querySelectorAll(".element");
const fixedDiv = document.querySelector(".outer");

function elementsAnimation() {
  elems.forEach(function (e) {
    e.addEventListener("mouseenter", function () {
      fixedDiv.style.display = "initial";
      const img = e.getAttribute('src')
      fixedDiv.style.backgroundImage = `url(${img})`
      
    });

    e.addEventListener("mouseleave", function () {
      fixedDiv.style.display = "none";
    });
  });
}

elementsAnimation()




function slide(){
  const slideCon = document.querySelector('.slide')
  const menuBtn = document.querySelector(' header nav .menu button')
  const bottom = document.querySelector('.slide .bottom')

  // when user click on the bottom div the container div will be disappear/
  bottom.addEventListener('click', function(){
    menuBtn.click();
  })

  let a = 0;
  menuBtn.addEventListener('click', function(){
    if(a < 1){
      slideCon.style.top = 0;
      
      setTimeout(function(){
        bottom.style.top = 0;
      }, 100)
      a = 1;
      
    }else{
      slideCon.style.top = `${-100}%`
      a = 0;
    }
  })
  
}

slide()


const main = document.querySelector('main')
const cursor = document.querySelector('.cursor')

main.addEventListener('mousemove', function(e){
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;
})