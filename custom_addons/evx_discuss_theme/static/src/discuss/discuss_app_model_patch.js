/** @odoo-module **/

import { DiscussApp } from "@mail/core/public_web/discuss_app_model";
import { patch } from "@web/core/utils/patch";

const discussAppNew = DiscussApp.new;

patch(DiscussApp, {
    new(...args) {
        const record = discussAppNew(...args);
        record.INSPECTOR_WIDTH = 280;
        record.COMPACT_SIDEBAR_WIDTH = 72;
        return record;
    },
});
