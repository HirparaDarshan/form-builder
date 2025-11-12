$(document).ready(function() {

    $('#nextButton').on('click', function() {
        const selectedFormId = $('#typeSelector').val();
        // Hide all form sections
        $('.form-section').hide();
        $('#inputContainer').hide();
        // Show the selected form section
        if (selectedFormId) {
            const selectedForm = $('#' + selectedFormId);
            if (selectedForm.length) {
                selectedForm.show();
            }
        }
    });

    // form submit and validation
    $(".form-section form" ).each(function() {
        $(this).validate({
            rules: {
                id : {
                    required: true
                },
                name: {
                    required: true
                }
            },
            messages: {
                id: {
                    required: "Please enter id."
                },
                name: {
                    required: "Please enter name."
                }
            },
            submitHandler: function(form) {
                        var formData = {};
                        $(form).serializeArray().forEach(function(item) {
                            if (item.value) { 
                                formData[item.name] = item.value;
                            }
                        });  
                        $(form).find('input[name="values"]').each(function() {
                            if (this.value) {
                                if (!formData['options']) {
                                    formData['options'] = [];
                                }  
                                formData['options'].push(this.value);
                            }
                        });
                        var existingJsonString = $("#jsonDataDisplay").text().trim();
                        var dataArray =[];
                        if (existingJsonString) {
                                dataArray = JSON.parse(existingJsonString);
                        }
                        dataArray.push(formData);
                        var jsonString = JSON.stringify(dataArray, null, 1);
                        $("#jsonDataDisplay").text(jsonString);
                        form.reset();
                        }
        });
    });
            // jsonString
            $('#showbtn').on('click', function() {
                $('.form-section').hide();
                $('#inputContainer').empty();
                const container = $('#inputContainer')
                const existingJsonString = $( "#jsonDataDisplay" ).text().trim();
                const dataArray = JSON.parse(existingJsonString);
                    dataArray.forEach(function(field) {
                        let inputElement = '';
                        switch(field.type) {
                            case 'text':
                            case 'email':
                            case 'number':
                            case 'password':
                                field.required = (field.required === "true") ? 'required' : '';
                                field.readonly = (field.readonly === "true") ? 'readonly' : '';
                                inputElement = `<label for="${field.id}">${field.label || ''}</label><br>
                                                <input 
                                                        type="${field.type}"  
                                                        id="${field.id}" 
                                                        class="${field.class || ''} mb-2" 
                                                        name="${field.name}" 
                                                        placeholder="${field.placeholder || ''}"
                                                        ${field.required}
                                                        ${field.readonly}><br>`;
                                break;
                            case 'textarea':
                                field.required = (field.required === "true") ? 'required' : '';
                                field.readonly = (field.readonly === "true") ? 'readonly' : '';
                                inputElement = `<label for="${field.id}">${field.label || ''}</label><br>
                                                <textarea 
                                                        id="${field.id}"
                                                        class="${field.class || ''} mb-2" 
                                                        name="${field.name}" 
                                                        placeholder="${field.placeholder || ''}"
                                                        ${field.required}
                                                        ${field.readonly}></textarea><br>`;
                                break;
                            case 'select':
                                field.required = (field.required === "true") ? 'required' : '';
                                inputElement = `<label for="${field.id}">${field.label || ''}</label> 
                                                <select id="${field.id}"  
                                                        class="${field.class || ''} mb-2" 
                                                        name="${field.name}"
                                                        ${field.required}><br>`;
                                                if (field.options) {
                                                    field.options.forEach(function(option) {
                                                        inputElement += `<option value="${option}">${option}</option>`;
                                                    });
                                                }
                                 inputElement += `</select><br>`;
                                break;
                            case 'checkbox':
                                if (field.options) {
                                    field.options.forEach(function(option, index) {
                                        field.required = (field.required === "true") ? 'required' : '';
                                        inputElement +=`<div class="form-check mb-2">
                                                        <label for="${field.id}_${index}">${option}</label>
                                                        <input  type="checkbox" 
                                                                name="${field.name}" 
                                                                id="${field.id}_${index}" 
                                                                value="${option}"
                                                                ${field.required}></div><br>`;
                                    });
                                }
                                break;
                            case 'radio':
                                if (field.options) {
                                    field.options.forEach(function(option, index) {
                                        field.required = (field.required === "true") ? 'required' : '';
                                        inputElement += `<div class="form-check mb-2">
                                            <input type="radio" name="${field.name}" 
                                                                id="${field.id}_${index}" 
                                                                value="${option}" 
                                                                ${field.required}>
                                            <label for="${field.id}_${index}">${option}</label>
                                        </div><br>`;
                                    });
                                }
                                break;
                            case 'button':
                            case 'submit':
                            case 'reset':
                                inputElement = `<button 
                                                    type="${field.type}" 
                                                    id="${field.id}" 
                                                    class="${field.class || ''} mb-2"
                                                    name="${field.name || ''}">
                                                    ${field.name}
                                                </button> <br>`;
                                break;
                        }
                        container.append(inputElement);
                    });
                $('#inputContainer').show();
            });
    // options of checkbox, radio and dropdown
    $('.addOptionbutton').on('click', function() {
      const newOptionInput = `<input type="text" class="form-control mb-3" name="values" placeholder=" new option">`;
      $(newOptionInput).insertBefore(this);
    });
});
