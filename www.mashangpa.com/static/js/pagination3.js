var debugflag = false;
document.onkeydown = function () {
    if ((e.ctrlKey) && (e.keyCode === 83)) {
        return false
    }
}
;
document.onkeydown = function () {
    var e = window.event || arguments[0];
    if (e.keyCode === 123) {
        return false
    }
}
;
document.oncontextmenu = function () {
    return false
}
;
!function () {
    if (window.outerWidth - window.innerWidth > 210 || window.outerHeight - window.innerHeight > 210) {

    }
    let handler = setInterval(() => {
        console.log("6666")
        }
        , 2000*60)
}();


function loadPage(pageNumber) {
    // 使用全局变量 problemId
    const params = {
        page: pageNumber,
    };
    const queryString = new URLSearchParams(params).toString();
    fetch(`/api/problem-detail/${problemId}/data/?${queryString}`)
        .then(response => response.json())
        .then(data => updatePageContent(data))
        .catch(error => console.error('Error fetching problem details:', error));
}
