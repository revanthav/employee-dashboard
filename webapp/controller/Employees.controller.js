sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("com.demo.employeedashboard.controller.Employees", {
        onInit() {
            this._sSearch = "";
        },

        onSearch(oEvent) {
            const sQuery = oEvent.getParameter("newValue") || oEvent.getParameter("query") || "";
            this._sSearch = sQuery;
            this._applyFilters();
        },

        onDepartmentChange() {
            this._applyFilters();
        },

        _applyFilters() {
            const aFilters = [];

            // Add search filters if search string is not empty
            if (this._sSearch) {
                aFilters.push(new Filter({
                    filters: [
                        new Filter("name", FilterOperator.Contains, this._sSearch),
                        new Filter("employeeId", FilterOperator.Contains, this._sSearch)
                    ],
                    and: false
                }));
            }

            // Add department filter if selected key is not "All"
            const sDepartmentKey = this.byId("departmentSelect").getSelectedKey();
            if (sDepartmentKey && sDepartmentKey !== "All") {
                aFilters.push(new Filter("department", FilterOperator.EQ, sDepartmentKey));
            }

            // Apply filters to the employees table
            const oTable = this.byId("employeesTable");
            const oBinding = oTable.getBinding("items");
            oBinding.filter(aFilters);
        }
    });
});