document.addEventListener("DOMContentLoaded", function () {

    const detailButtons = document.querySelectorAll(".detail-btn");

    detailButtons.forEach(button => {
        button.addEventListener("click", function () {
            const carName = this.getAttribute("data-name");
            alert("Bạn đang yêu cầu xem thông số kỹ thuật và báo giá xe: " + carName + ".\nTư vấn viên Toyota sẽ liên hệ lại với bạn trong ít phút!"); 
        });
    });
  
    const themeButton = document.getElementById("theme-btn");

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "Đổi màu giao diện (Sáng)";
        } else {
            themeButton.textContent = "Đổi màu giao diện (Tối)";
        }
    });

}); 
