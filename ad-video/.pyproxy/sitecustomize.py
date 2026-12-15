import os
try:
    import edge_tts
    _C = edge_tts.Communicate.__init__
    def _i(self, *a, **k):
        k.setdefault('proxy', os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'))
        _C(self, *a, **k)
    edge_tts.Communicate.__init__ = _i
except Exception:
    pass
