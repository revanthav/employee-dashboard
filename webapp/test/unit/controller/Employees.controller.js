/*global QUnit*/

sap.ui.define([
	"com/demo/employeedashboard/controller/Employees.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Employees Controller");

	QUnit.test("I should test the Employees controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
