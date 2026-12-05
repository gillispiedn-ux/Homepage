
$(".shape").click(function() {
    $(this).toggleClass("moved");
});


$(".shape").draggable();

$("#reset").click(function() {
    $(".shape").removeClass("moved");

    $(".shape").animate({
        top: 0,
        left: 0
    }, 800);
});