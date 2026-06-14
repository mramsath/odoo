{
    'name': 'EVX Branding',
    'version': '1.0.0',
    'category': 'Customizations',
    'summary': 'Custom login screen and backend branding for EVX warehouse',
    'description': """
EVX Branding
============
Customizes the Odoo login page and default landing experience without
modifying core Odoo source code.
    """,
    'author': 'EVX',
    'license': 'LGPL-3',
    'depends': [
        'web',
    ],
    'data': [
        'views/login_templates.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'evx_branding/static/src/scss/login.scss',
        ],
    },
    'installable': True,
    'application': False,
}
