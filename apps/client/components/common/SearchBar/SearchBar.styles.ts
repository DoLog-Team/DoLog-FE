export const searchBarStyles = {
	wrapper:
		"flex items-center gap-[3px] w-full h-11 px-3 py-2.5 " +
		"bg-bg-normal rounded-lg border border-stroke-lighter " +
		// 입력 중에는 Input 과 같은 진한 테두리
		"focus-within:border-stroke-inverse",

	input: "flex-1 bg-transparent outline-none " + "text-body1 placeholder:text-lightest",
};
