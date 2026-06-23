 $(function(){
    const $frame = $("#menu");

    $frame.sly({
        horizontal: 1,
        itemNav: "basic",
        smart: 1,
        activateOn: "click",
        speed: 300,
        mouseDragging: 1,
        touchDragging: 1,
        startAt: 0,
        scrollBy: 1,
        elasticBounds: 1,
        releasingSwing: 1
    });
    
});