$(function () {
  let searchInput = document.querySelector(".search-input");
  let searchBody = document.querySelector("#Search-bar");
  let mobileFooterSearchInput = document.querySelector(".mobile-search-icon");

  searchInput.addEventListener("click", function () {
    searchBody.classList.add("search-active");
  });

  searchBody.addEventListener("click", function (e) {
    if (e.target.classList.contains("search-active")) {
      searchBody.classList.remove("search-active");
    }
  });

  mobileFooterSearchInput.addEventListener("click", function () {
    searchBody.classList.toggle("search-active");
  });

  $(".hero-section").slick({
    dots: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 1000,
    prevArrow:'<button type="button" class="hero_prev"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" fill-rule="evenodd" d="m15 4l2 2l-6 6l6 6l-2 2l-8-8z" /></svg></button>',
    nextArrow:'<button type="button" class="slick-next"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" fill-rule="evenodd" d="m9.005 4l8 8l-8 8L7 18l6.005-6L7 6z" /></svg></button>'
  });

  // *Quantity card start

  const increaseBtn = document.querySelector(".Quantity_card .increase");
  const increaseInput = document.querySelector('.Quantity_card input');
  const decreaseBtn = document.querySelector(".Quantity_card .decrease");

  increaseBtn.addEventListener('click', function(){
    increaseInput.value = parseInt(increaseInput.value) + 1;
  })

  decreaseBtn.addEventListener('click',function(){
    if(increaseInput.value >1){
      increaseInput.value = parseInt(increaseInput.value) - 1;
    }
  })

  increaseInput.addEventListener('keyup',function(){
    if(increaseInput.value < 1){
      increaseInput.value = 1;
    }
  })
  // *Quantity card End

});
