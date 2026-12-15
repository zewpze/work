
$(document).on('click', '.loginSec_resetBtn', function () {
  $($(this).data('target')).val('').trigger('input').focus();
});

$(document).on('click', '.loginSec_pwdTog', function () {
  const $btn = $(this);
  const $input = $($btn.data('target'));
  const show = $input.attr('type') === 'password';

  $input.attr('type', show ? 'text' : 'password');
  $btn.attr('aria-pressed', String(!show)).attr('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보이기');
});

const getInvalidField = ($form) => {
  let invalid = null;

  $form.find('[data-label]').each(function () {
    const $el = $(this);
    const label = $el.data('label');
    const min = $el.data('minlength') || 0;
    const val = $el.val().trim();

    if (!val) {
      invalid = { $el: $el, message: label + '을(를) 입력해 주세요.' };
      return false;
    }
    if (min && val.length < min) {
      invalid = { $el: $el, message: label + '을(를) ' + min + '글자 이상 입력해 주세요.' };
      return false;
    }
    if ($el.attr('type') === 'tel' && !checkTelNumber(val)) {
      invalid = { $el: $el, message: label + '을(를) 형식에 맞게 입력해 주세요.' };
      return false;
    }
    if ($el.attr('type') === 'email' && !checkEmail(val)) {
      invalid = { $el: $el, message: '이메일을 형식에 맞게 입력해 주세요.' };
      return false;
    }
  });

  return invalid;
};

$(document).on('submit', '#perFrm, #comFrm, #stfFrm, #perEmailFrm, #perPassFrm, #comPassFrm', function () {
  const invalid = getInvalidField($(this));

  if (invalid) {
    alert(invalid.message);
    invalid.$el.focus();
    return false;
  }
});
