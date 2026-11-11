 dataTableOptions = updateColumnExportOption(dataTableOptions, [1, 2, 3, 4]);

let table = $('#lms_table').DataTable(dataTableOptions);





let assignmentSaving = false;
let pendingQuestionIds = null;

$(document).on("click", ".selectAllQuiz", function () {
    table.rows().nodes().to$().find('input[type="checkbox"].question')
        .prop("checked", this.checked);
    assignQuiz();
});

$(document).on("click", ".question", function () {
    assignQuiz();
});

check_losing_focus();
$('.losing_focus_acceptance_number_check').change(function (e) {
    e.preventDefault();
    check_losing_focus();
});


function check_losing_focus() {
    let isChecked = $('.losing_focus_acceptance_number_check').is(":checked");
    if (isChecked) {
        $('.losing_total_count_div').show();
    } else {
        $('.losing_total_count_div').hide();
    }
}

function assignQuiz() {
    const checkboxes = table.rows().nodes().to$().find('input[type="checkbox"].question');
    pendingQuestionIds = checkboxes.filter(":checked").map(function () {
        return this.value;
    }).get();
    $("#questionSelectAll").prop("checked", checkboxes.length > 0 && pendingQuestionIds.length === checkboxes.length);
    savePendingQuestions();
}

function savePendingQuestions() {
    if (assignmentSaving || pendingQuestionIds === null) return;

    const selectedQus = pendingQuestionIds;
    pendingQuestionIds = null;
    assignmentSaving = true;
    $.ajax({
        type: "POST", url: $(".ques_assign").val(), data: {
            _token: $(".csrf_token").val(),
            online_exam_id: $("#online_exam_id").val(),
            questions: selectedQus,
        }, success: function (data) {
            if (data.success === "Operation successful") {
                $("#totalQuestions").text(data.totalQus);
                $("#totalMarks").text(data.totalMarks);
                if (pendingQuestionIds === null) toastr.success("Successfully Assign", "Success");
            } else {
                toastr.error(data.success, "Warning");
                pendingQuestionIds = null;
                location.reload();
            }
        }, error: function () {
            toastr.error("Something went wrong!", "Error Alert");
            pendingQuestionIds = null;
            location.reload();
        }, complete: function () {
            assignmentSaving = false;
            savePendingQuestions();
        },
    });
}

function setQuestionTime() {
    var checkStatus = document.getElementById("set_question_time").checked;
    var perQTime = document.getElementById("per_question_time");
    var totalQTime = document.getElementById("total_question_time");
    if (checkStatus) {
        perQTime.style.display = "block";
        totalQTime.style.display = "none";
    } else {
        perQTime.style.display = "none";
        totalQTime.style.display = "block";
    }
}

function setLosingQuestionTime() {
    let perLosingQTime = document.getElementById("losingPerQusCount");
    let totalLosingQTime = document.getElementById("losingTotalQusCount");
    let losingType = document.getElementById("losingType").value;
    console.log(losingType)
    if (losingType != 1) {
        perLosingQTime.style.display = "block";
        totalLosingQTime.style.display = "none";
    } else {
        totalLosingQTime.style.display = "block";
        perLosingQTime.style.display = "none";
    }
}

function changeQuestionReview() {
    var checkStatus = document.getElementById("questionReview").checked;
    var showResult = document.getElementById("showResultDiv");
    if (checkStatus) {
        showResult.style.display = "none";
    } else {
        showResult.style.display = "block";
    }
}
