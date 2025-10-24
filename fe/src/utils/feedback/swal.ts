import Swal, {
  type SweetAlertOptions,
  type SweetAlertResult,
} from "sweetalert2";

const defaultOptions: SweetAlertOptions = {
  reverseButtons: true,
  buttonsStyling: false,
  focusCancel: true,
  theme: "dark",
  customClass: {
    container: "kinexi-swal__container",
    popup: "kinexi-swal",
    title: "kinexi-swal__title",
    htmlContainer: "kinexi-swal__content",
    actions: "kinexi-swal__actions",
    confirmButton: "btn btn-primary",
    cancelButton: "btn btn-ghost",
    denyButton: "btn btn-secondary",
    icon: "kinexi-swal__icon",
    input: "kinexi-swal__input",
  },
};

export const kinexiSwal = Swal.mixin(defaultOptions);

export type DialogOptions = SweetAlertOptions;

export const showDialog = <Result = unknown>(
  options: DialogOptions
): Promise<SweetAlertResult<Result>> => {
  const { showCancelButton, showDenyButton, ...rest } = options;

  return kinexiSwal.fire<Result>({
    showCancelButton,
    showDenyButton,
    confirmButtonText: rest.confirmButtonText ?? "Confirm",
    cancelButtonText:
      showCancelButton !== false
        ? rest.cancelButtonText ?? "Cancel"
        : rest.cancelButtonText,
    denyButtonText: showDenyButton
      ? rest.denyButtonText ?? "Later"
      : rest.denyButtonText,
    ...rest,
  }) as Promise<SweetAlertResult<Result>>;
};

export const showConfirmDialog = (
  options: DialogOptions = {}
): Promise<SweetAlertResult<boolean>> => {
  return showDialog<boolean>({
    icon: options.icon ?? "warning",
    showCancelButton: true,
    confirmButtonText: options.confirmButtonText ?? "Confirm",
    cancelButtonText: options.cancelButtonText ?? "Cancel",
    ...options,
  });
};

export default kinexiSwal;
