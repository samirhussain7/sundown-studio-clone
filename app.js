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
  const img = document.querySelector('nav img')

  // when user click on the bottom div the container div will be disappear/
  bottom.addEventListener('click', function(){
    menuBtn.click();
  })

  let a = 0;
  menuBtn.addEventListener('click', function(){
    if(a < 1){
      slideCon.style.top = 0;
      bottom.style.top = 0;
      img.style.opacity = 0;
      a = 1;
      
    }else{
      slideCon.style.top = `${-100}%`
      bottom.style.top = `-100%`
      img.style.opacity = 1;
      a = 0;
    }
  })
  
}

slide()


function introAnimation(){
  const introDiv = document.querySelector('.intro');

  setTimeout(() => {
    introDiv.style.top = '-100%';
  }, 3000);
}

introAnimation()


const Design = document.querySelector('.design');
const Project = document.querySelector('.project');
const Execution = document.querySelector('.execution');
const para = document.querySelector('.container .left p')
const imgDiv = document.querySelector('.container .right')


Design.addEventListener("click",function(){
    para.textContent = "Our team works with our clients to refine an idea and concept into an executable design. We create a final design that encompasses the brand narrative to bring stories to life and provide end-to-end design solutions from concept, design, and architectural drawings to 3D renderings."
    var img = './image/page4-1.webp';
    Project.style.left = "0vw"
    Design.style.left = "2vw"
    Design.style.color = "#EFEAE3"
    Execution.style.left = "0vw"
    Execution.style.color = "#504A45"
    Project.style.color = "#504A45"
    imgDiv.style.backgroundImage = `url(${img})`
})

Project.addEventListener("click",function(){
  para.textContent = "Once we have a design, our production team takes the lead in bringing it to life. We manage all stages of the project, from build specifications and technical drawings to site surveys, vendor management, and 2D & 3D production. We have an extensive network of partners to meet each unique design and project need."
  var img = './image/page4-2.webp';
    Project.style.right = "0vw"
    Project.style.left = "2vw"
    Project.style.color = "#EFEAE3"
    Design.style.left = "0vw"
    Design.style.color = "#504A45"
    Execution.style.color = "#504A45"
    Execution.style.left = "0vw"
    imgDiv.style.backgroundImage = `url(${img})`
})

Execution.addEventListener("click",function(){
    para.textContent = "We’re with you every step of the way, from the project initiation to launch day. Our production and design teams are onsite to direct and guide the process down to the last point of completion, ensuring success across the built space and experience."
    var img = './image/page4-3.webp';
    Project.style.left = "0vw"
    Design.style.left = "0vw"
    Execution.style.left = "2vw"
    Execution.style.color = "#EFEAE3"
    Project.style.color = "#504A45"
    Design.style.color = "#504A45"
    imgDiv.style.backgroundImage = `url(${img})`
})



function Swiperjs(){
  var swiper = new Swiper('.swiper', {
      slidesPerView: 3.4,
      direction: getDirection(),
      on: {
        resize: function () {
          swiper.changeDirection(getDirection());
        },
      },
    });

    function getDirection() {
      var windowWidth = window.innerWidth;
      var direction = window.innerWidth <= 760 ? 'horizontal' : 'horizontal';

      return direction;
    }
}

// Swiperjs()

var swiper = new Swiper('.swiper', {
  // Default settings (Mobile ke liye)
  direction: 'horizontal', 
  slidesPerView: 1.5, // Isse agla slide thoda sa dikhega, user ko pata chalega scroll karna hai
  spaceBetween: 20,

  // Responsive breakpoints
  breakpoints: {
    // Jab window width >= 768px (Desktop)
    768: {
      slidesPerView: 3.4,
      spaceBetween: 30,
      direction: 'horizontal'
    }
  }
});