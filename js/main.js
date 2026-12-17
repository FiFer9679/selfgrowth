// main.js - 全站共用脚本
// 1) 导航高亮  2) 学习记录搜索/类别筛选  3) 留言表单前端校验
(function () {
  "use strict";

  /* ---------- 1. 导航高亮：根据当前页面文件名 ---------- */
  var page = location.pathname.split("/").pop() || "index.html";
  if (page.indexOf(".html") === -1) page = "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  /* ---------- 2. 学习记录：关键词搜索 + 类别筛选 ---------- */
  var searchInput = document.getElementById("search-input");
  var studyItems = Array.prototype.slice.call(document.querySelectorAll(".study-item"));
  var noResult = document.getElementById("no-result");
  var resultCount = document.getElementById("result-count");

  if (searchInput && studyItems.length) {
    var currentCat = "all";

    function applyFilters() {
      var keyword = searchInput.value.trim().toLowerCase();
      var visibleCount = 0;
      studyItems.forEach(function (item) {
        var matchCat = currentCat === "all" || item.dataset.cat === currentCat;
        var matchKeyword = !keyword || item.textContent.toLowerCase().indexOf(keyword) !== -1;
        var show = matchCat && matchKeyword;
        item.classList.toggle("hidden", !show);
        if (show) visibleCount++;
      });
      if (resultCount) resultCount.textContent = "共 " + visibleCount + " 条记录";
      if (noResult) noResult.classList.toggle("hidden", visibleCount > 0);
    }

    searchInput.addEventListener("input", applyFilters);

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentCat = btn.dataset.cat;
        applyFilters();
      });
    });
  }

  /* ---------- 3. 留言表单：前端校验 ---------- */
  var form = document.getElementById("message-form");
  if (form) {
    var errName = document.getElementById("err-name");
    var errEmail = document.getElementById("err-email");
    var errMsg = document.getElementById("err-msg");
    var success = document.getElementById("form-success");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("f-name").value.trim();
      var email = document.getElementById("f-email").value.trim();
      var message = document.getElementById("f-msg").value.trim();

      var okName = name.length >= 2 && name.length <= 20;
      var okEmail = emailRe.test(email);
      var okMsg = message.length >= 10;

      errName.classList.toggle("hidden", okName);
      errEmail.classList.toggle("hidden", okEmail);
      errMsg.classList.toggle("hidden", okMsg);
      success.classList.toggle("hidden", !(okName && okEmail && okMsg));

      if (okName && okEmail && okMsg) {
        form.reset();
        // 纯前端演示：接入后端后在此处改为 fetch() 发送到服务器
      }
    });
  }
})();
