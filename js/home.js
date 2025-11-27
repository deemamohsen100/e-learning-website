$(document).ready(function(){

    $('.bars-btn').on('click' , function(){
        $('.nav-links-hidden').toggleClass('show-nav');
    });
      const savedTheme = localStorage.getItem('theme');
     if (savedTheme) 
        $('body').addClass(savedTheme);
    
       //dark mode
    const toggle=$('.toggle input');
    const savedMode=localStorage.getItem('mode');
    if(savedMode === 'dark'){
          $('body').addClass('dark-mode');
          toggle.prop('checked' , true);
    }
    toggle.on('change' , function(){
        if($(this).is(':checked')){
            $('body').addClass('dark-mode');
            localStorage.setItem('mode' , 'dark');
        }
         else{
            $('body').removeClass('dark-mode');
            localStorage.setItem('mode' , 'light');
        }

    });


////////////////////////////////////////////////////////////////////////////start sec-2/////////////////////////////////////////////////////////////////////////
    $('.arrow-btn1').on('click' , function(){
        $('.ben-card-paragraph1').toggleClass('show');
    });
    $('.arrow-btn2').on('click' , function(){
        $('.ben-card-paragraph2').toggleClass('show');
    });
    $('.arrow-btn3').on('click' , function(){
        $('.ben-card-paragraph3').toggleClass('show');
    });
    $('.arrow-btn4').on('click' , function(){
        $('.ben-card-paragraph4').toggleClass('show');
    });
    $('.arrow-btn5').on('click' , function(){
        $('.ben-card-paragraph5').toggleClass('show');
    });
    $('.arrow-btn6').on('click' , function(){
        $('.ben-card-paragraph6').toggleClass('show');
    });
    $('.ben-btn').on('click' , function(){
        $('.ben-card4,.ben-card5,.ben-card6').toggleClass('view-cards');
    });
    ////////////////////////////////////////////////////////////////////////////end sec-2/////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////start sec-3///////////////////////////////////////////////////////////////////////

    $('.course-btn').on('click' , function(){
        $('.course-card-5,.course-card-6').toggleClass('course-view-cards');
    });
    ////////////////////////////////////////////////////////////////////////////end sec-3/////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////start sec-4///////////////////////////////////////////////////////////////////////
    $('.view-testimonials-btn').on('click' , function(){
         $('.testimonial-mobile ,.testimonial-graphic').toggleClass('testimonial-view-cards');
    });
     $('.web-story-btn').on('click' , function(){
        $('.web-p-hidden').toggleClass('view-p-hidden');

     });
      $('.uiux-story-btn').on('click' , function(){
        $('.uiux-p-hidden').toggleClass('view-p-hidden');

     });
      $('.mobile-story-btn').on('click' , function(){
        $('.mobile-p-hidden').toggleClass('view-p-hidden');

     });
      $('.graphic-story-btn').on('click' , function(){
        $('.graphic-p-hidden').toggleClass('view-p-hidden');

     });
     ////////////////////////////////////////////////////////////////////////////end sec-4////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////start sec-5///////////////////////////////////////////////////////////////////////
     $('.yearly').on('click' , function(){
            $('.monthly').css({
                'background-color':'var(--card-bg)',
                'color':'var(--text-color)'
            });

            $('.yearly').css({
                'background-color':'var(--primary-color)',
                 'color':'white'
            });

            $('.monthly-plans').css('display' , 'none');
            $('.yearly-plans').css('display' , 'flex');

     });

     $('.monthly').on('click' , function(){
            $('.monthly').css({
                    'background-color':'var(--primary-color)',
                    'color' : 'white'
            });

            $('.yearly').css({
                    'background-color':'var(--card-bg)',
                    'color':'var(--text-color)'
            });
            
            $('.yearly-plans').css('display' , 'none');
            $('.monthly-plans').css('display' , 'flex');

     });
     ////////////////////////////////////////////////////////////////////////////end sec-5///////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////start sec-6///////////////////////////////////////////////////////////////////////


     //عند الفتح
    $('.panel-collapse').on('show.bs.collapse' , function(){
        $(this).prev('.panel-heading').find('.open').hide();
        $(this).prev('.panel-heading').find('.close-faq').show();
    });
    // عند الاغلاق
    $('.panel-collapse').on('hide.bs.collapse' , function(){
        $(this).prev('.panel-heading').find('.open').show();
        $(this).prev('.panel-heading').find('.close-faq').hide();
    });
    //اظهار الاسئلة المخفية
    $('.faqs-btn').on('click' , function(){
        $('.panel-hidden').toggleClass('panel-show');
    })
            
 });





