function generateHallTicket() {

    const student = {
        studentId: document.getElementById("studentId").value,
        studentName: document.getElementById("studentName").value,
        branch: document.getElementById("branch").value,
        examCenter: document.getElementById("examCenter").value
    };

    const contentType = document.getElementById("contentType").value;
    const acceptType = document.getElementById("acceptType").value;

    Swal.fire({
        title: "Sending Request...",
        text: `Content-Type: ${contentType} | Accept: ${acceptType}`,
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
    });

    fetch("/hallticket/generate", {
        method: "POST",
        headers: {
            "Content-Type": contentType,
            "Accept": acceptType
        },
        body: contentType === "application/json" ? JSON.stringify(student) : "dummy-invalid-body"
    })
        .then(response => {
            if (!response.ok) throw new Error(response.status);
            return response.blob();
        })
        .then(blob => {
            Swal.close();
            Swal.fire({
                icon: "success",
                title: "✅ PDF Generated Successfully",
                timer: 1800,
                showConfirmButton: false
            });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "HallTicket.pdf";
            link.click();
        })
        .catch(err => {
            Swal.close();
            Swal.fire({
                icon: "error",
                title: "❌ Request Failed",
                text: `Backend rejected request. Status Code: ${err.message}\n(Exactly Correct)`
            });
        });
}
