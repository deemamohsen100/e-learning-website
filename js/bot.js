$(document).ready(function () {
   const savedTheme=localStorage.getItem('theme');
   if(savedTheme)
    $('body').addClass('savedTheme');

    const data={
        askAboutCourses:{
            'uxui':`UXUI learn you to Master the art of creating intuitive user interfaces (UI) and enhancing user experiences (UX). Learn design principles, wireframing, prototyping, and usability testing techniques.<a href="courses-open-page.html" class="link">Follow this link to learn more about UXUI course</a>`,

            "web": 'Web design learn you the fundamentals of web design, including HTML, CSS, and responsive design principles. Develop the skills to create visually appealing and user-friendly websites.<a href="web.html" class="link">Follow this link to learn more about Web course</a>',

            "mobile": 'Mobile App Development learn you to Dive into the world of mobile app development. Learn to build native iOS and Android applications using industry-leading frameworks like Swift and Kotlin.<a href="mobile.html" class="link">Follow this link to learn more about Mobile development course</a>',

            "graphic": 'Graphic Design learn you alot of things including typography, color theory, layout design, and image manipulation techniques. Create visually stunning designs for print and digital media.<a href="graphic.html" class="link">Follow this link to learn more about Graphic course</a>',

            "front": 'Front-End Web Development Become proficient in front-end web development. Learn HTML, CSS, JavaScript, and popular frameworks like Bootstrap and React. Build interactive and responsive websites.<a href="frontend.html" class="link">Follow this link to learn more about Front-end course</a>'
        },
        themes:{

           "green": "Green theme activated , dear!",
            "blue": "Blue theme activated , dear!",
            "violet": "Violet theme activated , dear!",
            "purple": "Purple theme activated , dear!",
            "original": "Original theme activated , dear!"
        },
        askAboutServices: {
            "support": "Our website provide support through Q&A sections, discussion forums, and regular feedback. Some courses may also offer live sessions or direct messaging.",

            "offline": "many of our courses allow downloading of materials such as PDFs, videos, or slides. Availability depends on the course and instructor permissions.",
            
        }
       
    }

    
    function addMessage(text,sender){

       const msg = $('<div>').addClass('message ' + sender);
       const content = $('<span>').html('');
        msg.append(content);
         $('#chatbox').append(msg);

        let i=0;//counter
        const interval=  setInterval(() => {
           content.html(text.substring(0, i + 1));
            i++;
            if(i >= text.length){
                clearInterval(interval);//for stop
            }
            $('#chatbox').scrollTop($('#chatbox')[0].scrollHeight);

        }, 25);
        
    }
    
    



    $('#send').on('click' , function(){
        const input=$('#userInput').val().trim();
        if (!input)
            return;
        addMessage(input , 'user');
        $('#userInput').val('');
        setTimeout(()=>{
            let reply = 'Oops! I could not find an answer to that. Try rephrasing your question, and I will do my best to help!';
            for(let section in data){
                const category = data[section];
                for(let key in category){
                    if(input.toLowerCase().includes(key.toLowerCase())){
                         reply = category[key];
                     if( section === 'themes'){
                        $('body').removeClass('green-theme blue-theme violet-theme purple-theme original-theme');
                        $('body').addClass(`${key}-theme`);
                        localStorage.setItem('theme' , `${key}-theme`);
                     }
                       break;
                    }
                    
                }
            }
             addMessage(reply , 'bot');
        } , 2000);
       
    })
  
   
     
    $('#suggestions button').on('click' , function(){
        $('#userInput').val($(this).text());
        $('#send').click();
    });
    

});



    


    
