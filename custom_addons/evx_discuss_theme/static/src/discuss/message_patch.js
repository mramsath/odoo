/** @odoo-module **/

import { Message } from "@mail/core/common/message";
import { patch } from "@web/core/utils/patch";

patch(Message.prototype, {
    get attClass() {
        return {
            ...super.attClass,
            "evx-slack-message": true,
        };
    },
});
