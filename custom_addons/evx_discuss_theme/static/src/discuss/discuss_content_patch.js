/** @odoo-module **/

import { DiscussContent } from "@mail/core/public_web/discuss_content";
import { patch } from "@web/core/utils/patch";

patch(DiscussContent.prototype, {
    get showChannelHash() {
        return this.thread?.channel_type === "channel";
    },
});
