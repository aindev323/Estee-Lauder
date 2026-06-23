$(function(){
    let count = 0;
    let step;
    const items = $("#tab1 li");
    const total = items.length;

    items.hide();
    function setstep(){
        const wid = $(window).width();
        if(wid < 800) step = 9;
        else step =10;
    }

    function init(){
        setstep();
        count = step;

        items.hide();
        items.slice(0,count).show();
    }

    $("button.btn5").on("click", function(e){
        e.preventDefault();
        count = Math.min(count+step,total);
        items.slice(0,count).fadeIn();

        if(count >= total){
            $("button.btn5").fadeOut();
        }
    });

    $(window).on("resize",function(){
        init();
        $("button.btn5").show();
    });
    init();

    $("#tab1 li").click(function(){
        setTimeout(init, 0);
    });

});