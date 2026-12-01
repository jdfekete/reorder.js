/*jshint unused:false */
import { mean, dot, norm, normalize, transpose } from 'science';

export function zeroes(n) {
    var i = -1,
        a = [];
    if (arguments.length === 1) while (++i < n) {
	a[i] = 0;
    } else while (++i < n) {
	a[i] = zeroes.apply(this, Array.prototype.slice.call(arguments, 1));
    }
    return a;
}


const length = norm;

export { mean, dot, length, normalize, transpose };
