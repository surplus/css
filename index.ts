import type { Surplus } from "@surplus/types";
import S, {
	SignalOrType,
	SignalOrTypeArray,
	DataSignal as Sig,
} from "@surplus/s";

/**
 * Simple `className` assigner function that takes any truth-ey class names
 * from the (potentially nested) list of strings or signals, concatenates them,
 * and keeps the element updated with them as they change.
 *
 * Example usage:
 *
 * ```
 * const dynamicClass = S.value();
 * <div fn={css('some-class', dynamicClass)}></div>
 * ```
 *
 * @param classes Array (or array-of-array(-of-array-...)) of classnames to apply to the element.
 * @returns A function to be passed to `fn={...}` JSX attributes.
 */
export default function css<T extends Surplus.Element>(
	...classes: SignalOrTypeArray<string | null | undefined | false>[]
): (el: T) => void {
	const classSig = S(() =>
		(classes.flat() as SignalOrType<string | null | undefined | false>[])
			.map(S.$)
			.filter(Boolean)
			.join(" "),
	);

	return (el) =>
		S.on(classSig, () => {
			el.className = classSig();
		});
}
