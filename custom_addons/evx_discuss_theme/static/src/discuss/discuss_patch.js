/** @odoo-module **/

import { Discuss } from "@mail/core/public_web/discuss";
import { patch } from "@web/core/utils/patch";
import { onMounted } from "@odoo/owl";

patch(Discuss.prototype, {
    setup() {
        super.setup(...arguments);
        onMounted(() => {
            if (this.store.discuss.isSidebarCompact) {
                this.store.discuss.isSidebarCompact = false;
            }
        });
    },
});
