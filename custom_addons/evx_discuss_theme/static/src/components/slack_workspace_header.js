/** @odoo-module **/

import { Component } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

export class EvxSlackWorkspaceHeader extends Component {
    static template = "evx_discuss_theme.SlackWorkspaceHeader";
    static props = {};

    setup() {
        this.store = useService("mail.store");
        this.user = useService("user");
    }

    get workspaceName() {
        return (
            this.store.companyName ||
            this.user.activeCompany?.name ||
            "EVX Workspace"
        );
    }
}
