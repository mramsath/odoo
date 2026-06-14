from odoo.addons.web.controllers.home import Home as WebHome


class Home(WebHome):
    """Hook for post-login redirects and future warehouse landing pages."""

    def _login_redirect(self, uid, redirect=None):
        # Keep explicit redirects; otherwise land on the backend home.
        if redirect:
            return super()._login_redirect(uid, redirect=redirect)
        return '/odoo'
