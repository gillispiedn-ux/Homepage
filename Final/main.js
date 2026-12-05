$(".fabric, .archive-object").each(function() {
    $(this).data("startTop", $(this).position().top);
    $(this).data("startLeft", $(this).position().left);
});


$(".fabric, .archive-object").draggable({
    stack: ".fabric, .archive-object"
});


$("#reset").click(function() {
    $(".fabric, .archive-object").each(function() {
        $(this).animate({
            top: $(this).data("startTop"),
            left: $(this).data("startLeft")
        }, 800);
    });
});




$(".fabric").click(function() {

    let number = $(this).attr("id").replace("fabric", "");

    $(".archive-popup").hide();

    $("#popup" + number).fadeIn(200);

});

// CLOSE POP-UPS

$(".close-popup").click(function() {
    $(".archive-popup").fadeOut(200);
});

// ENLARGE NEWSPAPERS
$(".enlarge").click(function() {
    let image = $(this).attr("src");
    $("#enlarged-image").attr("src", image);
    $("#image-popup").fadeIn(200);
});

$("#close-image").click(function() {
    $("#image-popup").fadeOut(200);
});

// IMAGE CARDS

$("#photo1").click(function() {
    $(".archive-popup").hide();
    $("#photo-popup1").fadeIn(200);
});

$("#photo2").click(function() {
    $(".archive-popup").hide();
    $("#photo-popup2").fadeIn(200);
});