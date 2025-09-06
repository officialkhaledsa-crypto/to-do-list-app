// الحصول على العناصر من الصفحة
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// إضافة مستمع حدث (event listener) للزر
addTaskBtn.addEventListener('click', function() {
    // الحصول على قيمة حقل الإدخال
    const taskText = taskInput.value.trim();

    // التحقق من أن حقل الإدخال ليس فارغاً
    if (taskText !== '') {
        // إنشاء عنصر قائمة جديد (li)
        const newLi = document.createElement('li');
        newLi.textContent = taskText;

        // إضافة عنصر القائمة إلى القائمة (ul)
        taskList.appendChild(newLi);

        // مسح حقل الإدخال بعد الإضافة
        taskInput.value = '';
    }
});