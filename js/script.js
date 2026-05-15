
$(function(){
  const mainSwiper = new Swiper(".mainSwiper", {
    loop: true,
  
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
  const swiper = new Swiper(".caseSwiper", {
    loop: true,
    slidesPerView: 4,
    centeredSlides: false,
    spaceBetween: 18,
  
    pagination: {
      el: ".case-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".case-button-next",
      prevEl: ".case-button-prev",
    },
  });

  let tabBtns = $('.clients_category')
  let tabContents = $('.clients_logos')
  // console.log(tabBtns)
  console.log(tabContents)

  tabBtns.click(function(e){
    e.preventDefault();
    let idx=$(this).index()
    // console.log(idx)
    tabBtns.removeClass('active')
    $(this).addClass('active')
    tabContents.stop().hide()
    tabContents.eq(idx).stop().show()
  })
  tabBtns.eq(0).trigger('click')
})
