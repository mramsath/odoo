{
    'name': 'EVX Discuss Slack Theme',
    'version': '1.0.0',
    'category': 'Customizations',
    'summary': 'Slack-like UI for Odoo Discuss',
    'description': """
EVX Discuss Slack Theme
=======================
Transforms Odoo Discuss into a Slack-like experience using custom SCSS,
OWL patches, and template extensions — without modifying core mail code.
    """,
    'author': 'EVX',
    'license': 'LGPL-3',
    'depends': [
        'mail',
        'evx_branding',
    ],
    'assets': {
        'web.assets_backend': [
            'evx_discuss_theme/static/src/scss/variables.scss',
            'evx_discuss_theme/static/src/scss/discuss_slack_theme.scss',
            'evx_discuss_theme/static/src/components/**/*.xml',
            'evx_discuss_theme/static/src/components/**/*.js',
            'evx_discuss_theme/static/src/discuss/xml/**/*.xml',
            'evx_discuss_theme/static/src/discuss/**/*.js',
        ],
    },
    'installable': True,
    'application': False,
}
