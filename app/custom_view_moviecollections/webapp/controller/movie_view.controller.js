sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
], (Controller, MessageBox, Fragment, MessageToast,Filter, FilterOperator) => {
    "use strict";
        
    return Controller.extend("customviewmoviecollections.controller.movie_view", {
            onInit() {
            },
            onCollapseExpandPress: function() {
			const oSideNavigation = this.byId("sideNavigation"),
				bExpanded = oSideNavigation.getExpanded();

			oSideNavigation.setExpanded(!bExpanded);
		},
            submit: function () {
                var title = this.getView().byId("title").getValue();
                var director = this.getView().byId("director").getValue();
                var leadactor = this.getView().byId("leadactor").getValue();
                var language = this.getView().byId("language").getValue();
                var genre = this.getView().byId("genre").getValue();
                var year = this.getView().byId("year").getValue();
                var oModel = this.getView().getModel();

                var oContext = oModel.bindList("/Movies").create({
                    "title": title,
                    "director": director,
                    "leadactor": leadactor,
                    "language": language,
                    "genre": genre,
                    "year": year
                });




                oContext.created().then(() => {
                    MessageBox.success("product Added Successfully");
                    this.getView().byId("title").setValue(null);
                    this.getView().byId("director").setValue(null);
                    this.getView().byId("leadactor").setValue(null);
                    this.getView().byId("language").setValue(null);
                    this.getView().byId("genre").setValue(null);
                    this.getView().byId("year").setValue(null);
                }).catch((err) => {
                    MessageBox.error("error adding new movie");
                    console.error("error adding Item : " + err);
                });
            },
            
        onAddMoviesPressed: function(){
            this.hideAllPanels();
            var oPanel = this.byId("Panel1");
            oPanel.setVisible(true);
        },
         onViewDetailsMoviesPressed: function(){
            this.hideAllPanels();
            var oPanel = this.byId("Panel2");
            oPanel.setVisible(true);
        },
        onEditPressed : function() {
            this.hideAllPanels();
            var oPanel = this.byId("Panel3");
            oPanel.setVisible(true);
        },
        hideAllPanels: function(){
            this.byId("Panel1").setVisible(false);
            this.byId("Panel2").setVisible(false);
            this.byId("Panel3").setVisible(false);

        },
        onActionPressed: function(oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();
            this._oSelectedContext = oContext;

            if(!this._oActionSheet) {
                Fragment.load({
                    id: this.getView().getId(),
                    name: "customviewmoviecollections.view.ActionSheet",
                    controller:this
                }).then(function(oActionSheet){
                    this._oActionSheet = oActionSheet;
                    this.getView().addDependent(this._oActionSheet);
                    this._oActionSheet.openBy(oButton);
                }.bind(this));
            }
            else{
                this._oActionSheet.openBy(oButton);
            }
        },
        onDeletePress : function() {
            var oContext = this._oSelectedContext;
            var sMovieId = oContext.getProperty("ID");
            MessageBox.confirm("Are you sure you want to delete this movie with ID:"+ sMovieId +"?",{
                actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                onClose: function(oAction){
                    if (oAction === MessageBox.Action.YES) {
                        oContext.delete("$direct").then(function(){
                            MessageBox.success("Movie ID :"+ sMovieId +"deleted successfully.");
                        }).catch(function(oError) {
                            MessageBox.error("Error deleting Movie ID :" + sMovieId + "." + oError + " Please try again later.");
                        });
                    }
                }
            })
        },
        onEditPress : function(){
            var oData = this._oSelectedContext.getObject();
            MessageToast.show("Edit action for Item ID: "+oData.ID);
            this.onEditPressed();
            var product_model = this.getOwnerComponent().getModel();
            let aFilters = [
                new Filter("ID", FilterOperator.EQ, oData.ID)
            ];
            let oBinding = product_model.bindList("/Movies");
            oBinding.filter(aFilters);

            oBinding.requestContexts().then((aContexts) => { 
                // Handle the retrieved contexts 
                if(aContexts.length > 0) {
                    aContexts.forEach((oContext) => {
                        let oUser = oContext.getObject();
                        this.getView().byId("titleUpdate").setValue(oUser.title);
                        this.getView().byId("directorUpdate").setValue(oUser.director);
                        this.getView().byId("leadactorUpdate").setValue(oUser.leadactor);
                        this.getView().byId("languageUpdate").setValue(oUser.language);
                        this.getView().byId("genreUpdate").setValue(oUser.genre);
                        this.getView().byId("yearUpdate").setValue(oUser.year);
                    });
                }
                else{
                    MessageBox.error("No Movie found with the specified ID.");
                }
            }).catch((oError) => {
                 MessageBox.error("Error retrieving Movie details: " + oError);
            });
        },
        updateItem : function(){
            var title = this.getView().byId("titleUpdate").getValue();
            var director = this.getView().byId("directorUpdate").getValue();
            var leadactor = this.getView().byId("leadactorUpdate").getValue();
            var language = this.getView().byId("languageUpdate").getValue();
            var genre = this.getView().byId("genreUpdate").getValue();
            var year = this.getView().byId("yearUpdate").getValue();


            var update_oModel = this.getView().getModel();
            var sPath = "/Movies('"+itemCode+"')";
            var oContext = update_oModel.bindContext(sPath).getBoundContext();

            var oView = this.getView();
            function resetBusy(){
                oView.setBusy(false);
            }
            oView.setBusy(true);

            oContext.setProperty("title",title);
            oContext.setProperty("director",director);
            oContext.setProperty("leadactor",leadactor);
            oContext.setProperty("language",language);
            oContext.setProperty("genre",genre);
            oContext.setProperty("year",year);

            update_oModel.submitBatch("auto").then(function(){
                resetBusy();
                MessageBox.success("Movie details update successfully");
            }).catch(function(err){
                resetBusy();
                MessageBox.error("An error occurred while updating the item :"+err);
            });
        }       
    });
});