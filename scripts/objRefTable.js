const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Text,
		C3.Plugins.Mouse,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.Text.Acts.TypewriterText,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.Mouse.Cnds.OnObjectClicked,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.Sprite.Acts.SetOpacity
	];
};
self.C3_JsPropNameTable = [
	{Fundo: 0},
	{Background: 0},
	{Taluya: 0},
	{Elliot: 0},
	{M4: 0},
	{Terminal: 0},
	{Porta: 0},
	{Bastao: 0},
	{Texto: 0},
	{Mouse: 0},
	{Camera: 0},
	{Mensagem: 0},
	{terminalAtivo: 0},
	{camerasDesligadas: 0},
	{portaAberta: 0}
];

self.InstanceType = {
	Fundo: class extends self.ISpriteInstance {},
	Background: class extends self.ISpriteInstance {},
	Taluya: class extends self.ISpriteInstance {},
	Elliot: class extends self.ISpriteInstance {},
	M4: class extends self.ISpriteInstance {},
	Terminal: class extends self.ISpriteInstance {},
	Porta: class extends self.ISpriteInstance {},
	Bastao: class extends self.ISpriteInstance {},
	Texto: class extends self.ITextInstance {},
	Mouse: class extends self.IInstance {},
	Camera: class extends self.ISpriteInstance {},
	Mensagem: class extends self.ITextInstance {}
}