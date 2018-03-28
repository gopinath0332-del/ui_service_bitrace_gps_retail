$(document).ready(function () {
    new UserVehicleMapping();
});


function UserVehicleMapping() {
    var context = this;
    this.users = [];
    this.selectedUser = 0;
    this.selectedVehicle = [];
    this.table = null;
    /**
     * Method to load vehicle and driver mapping
     */
    this.getVehicleMapping = function () {
        this.getUsers();
        $.ajax({
            url: "getVehicleMappingList",
            async: false,
            success: function (response) {
                context.loadTable(response);
            },
            error: function (response) {
                displayMessage("Error" + response);
            },
            method: "GET"
        });
    };

    /**
     * Method to load table with data.
     * @param tableData
     */
    this.loadTable = function (tableData) {
        var data = tableData.map(function (item, index) {
            return {
                id: item.id,
                vehicleNumber: item.vehicle.vehicleNumber,
                driverName: item.employee.employeeName,
                userName: "",
                vehicle: item.vehicle,
                driver: item.employee,
                index: index
            }
        });
        var columns = [{
            title: "",
            data: "index",
            render: function (data, type, full, meta) {
                return "<input type='checkbox' class='custom-control-input table-checkbox' data-obj='" + full + "' id='" + data + "'>";
            }
        }, {
            title: "Vehicle Number",
            data: "vehicleNumber"
        }, {
            title: "Driver Name",
            data: "driverName"
        }, {
            title: "Assigned To",
            data: "userName"
        }];
        if (this.table) {
            this.table.clear();
            this.table.rows.add(data);
            this.table.draw();
        } else {
            this.table = $("#vehicleMapping").DataTable({
                "columns": columns,
                "data": data,
                "dom": '<"top"fi>rt<"bottom"lp><"clear">',
                "order": [[1, "asc"]]
            });
            var _self = this;
            $("#vehicleMapping tbody").on('change', 'input[type="checkbox"]', function (evt) {
                _self.showStatus("");
                var selectedData = data.find(function (item) {
                    return item.index == evt.target.id;
                });
                if ($(this).is(":checked")) {
                    if (selectedData && !_self.selectedVehicle.some(function (item) {
                            selectedData.index == item.index
                        })) {
                        _self.selectedVehicle.push(selectedData);
                    }
                } else {
                    _self.selectedVehicle = _self.selectedVehicle.filter(function (value) {
                        return value.index != selectedData.index;
                    });
                }
            });
        }
        this.loadUserList();
    };
    /**
     * Method to get user data
     */
    this.getUsers = function () {
        var _self = this;
        $.ajax({
            url: "getNonAdminUserlist",
            async: false,
            success: function (response) {
                _self.users = response;
            },
            error: function (response) {
                displayMessage("Error" + response);
                // _self.users = [[13,"bescomguest"],[14,"bescom"]];
            },
            method: "GET"
        });
    };
    /**
     * method to load user list
     */
    this.loadUserList = function () {
        var users = this.users.map(function (value) {
            return {
                id: value[0],
                name: value[1]
            }
        });
        var _self = this;
        users.unshift({
            id: 0,
            name: "-----"
        });
        // remove data if it exists already
        $(".action-holder").remove();
        var container = $(".user-vehicle-mapping .top");
        var div = $("<div>", {
            "class": "action-holder col col-md-10"
        }).appendTo(container);
        var select = $("<select>", {
            "class": "form-control",
            change: function (evt) {
                $("#assignUserBtn").attr("disabled",false);
                _self.selectedUser = evt.target.value;
            }
        });
        $(users).each(function () {
            select.append($("<option>").attr("value", this.id).text(this.name));
        });
        select.appendTo(div);

        $("<button>", {
            "id": "assignUserBtn",
            "text": "Assign User",
            "class": "btn btn-primary assign-user",
            "disabled": true,
            "click": this.assignUser.bind(this, select)
        }).appendTo(div);
        $("<span>",{
            "id":"msgIfno"
        }).appendTo(div);
    };

    this.assignUser = function (select) {
        var _self = this;
        if(this.selectedVehicle.length) {
            select.val(0);
            var data = this.selectedVehicle.map(function (value) {
                return {
                    id: value.id,
                    vehicle: {
                      id:  value.vehicle.id
                    },
                    user: {
                        id: _self.selectedUser
                    },
                    deleted: 0
                }
            });
            $.ajax({
                url: "vehicleUserMap",
                async: false,
                data: JSON.stringify(data),
                success: function (response) {
                    _self.assignUserDefaults();
                    _self.getVehicleMapping();
                    _self.showStatus("Successfully updated.","success", 1000);
                },
                error: function (response) {
                    _self.showStatus("Failed to update user vehicle mapping","warning");
                },
                method: "POST"
            })

        }else{
            this.showStatus("Select vehicle from table","warning");
        }
    };

    /**
     * method to reset default for assign user
     */
    this.assignUserDefaults = function () {
        this.selectedUser = 0;
        this.selectedVehicle = [];
        $("#assignUserBtn").attr("disabled",true);
    };

    /**
     * display status message for operations
     * @param msg
     * @param status
     * @param time
     */
    this.showStatus = function (msg,status,time) {
        var className = "";
        if(status == "success"){
            className = "success-msg"
        }else if(status == "warning"){
            className = "warning-msg";
        }
        var msgDom =$("#msgIfno")
        msgDom.html(msg).addClass(className);
        if(!status){
            msgDom.attr("class","")
        }
        if(time){
            setTimeout(function(){
              msgDom.html("");
            },time)
        }
    }

    // init functions
    this.getVehicleMapping();
}