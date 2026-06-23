document.addEventListener("DOMContentLoaded", function(){
    const select = document.querySelector("select");
    const tab1 = document.querySelector("#tab1");
    
    select.addEventListener("change", function(){
        const ab = this.value;
        const li = Array.from(document.querySelectorAll("#tab1 li:not(.banner2)"));
        const strName = ab;
        slideTarget(strName);

        function slideTarget(n){
            let detail
            if(n ==="0"){
                location.reload();
            }else if (n ==="1"){
                detail = li.sort(function(a,b){
                    const priceA = parseInt($(a).find("span.txt3").text().replace(/[^0-9]/g, ''));
                    const priceB = parseInt($(b).find("span.txt3").text().replace(/[^0-9]/g,''));
                    return priceA-priceB;
                });
            }else if (n ==="2"){
                detail = li.sort(function(a,b){
                    const priceA = parseInt($(a).find("span.txt3").text().replace(/[^0-9]/g, ''));
                    const priceB = parseInt($(b).find("span.txt3").text().replace(/[^0-9]/g,''));
                    return priceB-priceA;
                });
            }
            if (detail){
            tab1.innerHTML = "";
            detail.forEach(function(li){
                tab1.appendChild(li);
                });
            }
        }
    });
});