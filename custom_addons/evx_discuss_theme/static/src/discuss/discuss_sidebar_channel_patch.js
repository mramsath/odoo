/** @odoo-module **/

import { DiscussSidebarChannel } from "@mail/discuss/core/public_web/discuss_sidebar_categories";
import { patch } from "@web/core/utils/patch";

patch(DiscussSidebarChannel.prototype, {
    get attClass() {
        return {
            ...super.attClass,
            "evx-slack-channel-item": true,
        };
    },

    get attClassContainer() {
        return {
            ...super.attClassContainer,
            "evx-slack-channel-container": true,
        };
    },

    get itemNameAttClass() {
        return {
            ...super.itemNameAttClass,
            "evx-slack-channel-name": true,
        };
    },
});
