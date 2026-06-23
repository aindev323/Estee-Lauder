$(function(){
	$(".pds ul:not("+$(".list li a.selected").attr("href")+")").hide();
	$(".list li a").click(function(){
		$(".list li a").removeClass("selected"); 
		$(this).addClass("selected");
		$(".pds ul").hide();
		$($(this).attr("href")).show();
		return false;
	});
});	