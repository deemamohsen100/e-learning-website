$(document).ready(function(){
   
      $('form').on('submit' , function(e){
        
        if( $('.input-div-sign input').val() === ""){
                $('.input-div-sign input').css('border' , 'solid 1px red');
                $('.input-div-sign span').text('Name is required');
                e.preventDefault();
        
            return;
        }
        
        else{
                 $('.input-div-sign input').css('border' , 'solid 1px transparent');
                $('.input-div-sign span').text('');

        }

       

       
    });
    

});
 $(window).on('load', function (){
 $('.loading1').fadeIn(9000, function () {
    $('.loading1').fadeOut(9000);
  });
});
$(window).on('load', function (){
 $('.loader').fadeIn(9000, function () {
    $('.loader').fadeOut(9000);
  });
});