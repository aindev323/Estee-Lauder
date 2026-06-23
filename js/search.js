$(function(){  		
    $(".search").on("click",function(e){
        e.preventDefault();
        $(".search-modal").stop().fadeIn(400);
    });

    $(".search-cross").on("click",function(e){
        e.preventDefault();
        $(".search-modal").stop().fadeOut(400,function(){
            $("#search-input").val('');
        });
    });
});
