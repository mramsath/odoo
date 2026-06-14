/** @odoo-module **/

import { DiscussSidebar } from "@mail/core/public_web/discuss_sidebar";
import { EvxSlackWorkspaceHeader } from "@evx_discuss_theme/components/slack_workspace_header";
import { EvxSlackSidebarShortcuts } from "@evx_discuss_theme/components/slack_sidebar_shortcuts";
import { patch } from "@web/core/utils/patch";

patch(DiscussSidebar, {
    components: {
        ...DiscussSidebar.components,
        EvxSlackWorkspaceHeader,
        EvxSlackSidebarShortcuts,
    },
});

patch(DiscussSidebar.prototype, {
    onResize(width) {
        super.onResize(width);
        if (width <= 100) {
            this.store.discuss.isSidebarCompact = false;
        }
    },
});
