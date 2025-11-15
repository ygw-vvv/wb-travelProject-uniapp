let html2Escape = (strText) => {
	return strText.replace(/[<>&"]/g, function(c) {
		return {
			'<': '&lt;',
			'>': '&gt;',
			'&': '&amp;',
			'"': '&quot;'
		} [c];
	});
}

let fenToYuan = (val) => {
  const num = Number(val || 0);
  return (num / 100).toFixed(2);
}

export default {
	html2Escape,
	fenToYuan
}