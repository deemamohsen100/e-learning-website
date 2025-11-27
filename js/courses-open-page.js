$(document).ready(function(){
    $('.follow-icon').on('click' , function(){
        $('.follow p').css('display' , 'block');
    });
    $('.follow span').on('click' , function(){
        $('.follow').css('display' , 'none');
    });
});