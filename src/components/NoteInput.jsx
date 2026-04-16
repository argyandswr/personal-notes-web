import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // TODO [Basic] kelola nilai title sebagai controlled input.
      title: '',
      // TODO [Basic] kelola nilai body sebagai controlled textarea.
      body: '',
      formError: '',
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    // TODO [Basic] update state dengan nilai event.target.value.
    this.setState(() => {
      return {
        title: event.target.value,
      };
    });
    // TODO [Skilled] batasi judul maksimal 50 karakter dan tampilkan peringatan saat sisa karakter < 10.
    const limit = 50;
    const remainingChars = limit - this.state.title.length;
    if (remainingChars < 10) {
      console.warn(`Remaining Character ${remainingChars}`, event.target.value);
    }
    console.warn('[TODO] Handle title change', event.target.value);
  }

  onBodyChangeEventHandler(event) {
    // TODO [Basic] update state body agar textarea menjadi controlled component.
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
    console.warn('[TODO] Handle body change', event.target.value);
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    // TODO [Basic] panggil props.addNote dengan data title & body dari state, lalu reset form.
    // this.props.addNote(this.state);
    // TODO [Advanced] tolak submit ketika body kurang dari 10 karakter dan tampilkan pesan error.
    const { body } = this.state;
    if (body.length < 10) {
      this.setState({
        formError: 'Isi catatan minimal harus 10 characters',
      });
      return;
    }
    this.setState({ formError: '' });
    this.props.addNote(this.state);
    this.setState({ title: '', body: '' });

    console.warn('[TODO] Submit note', this.state);
  }

  render() {
    // TODO [Skilled] hitung sisa karakter jika menerapkan limit 50 karakter.
    const remainingChars = 50 - this.state.title.length; // update dengan nilai yang sesuai

    return (
      <div className='note-input' data-testid='note-input'>
        <h2>Buat catatan</h2>

        {/* // TODO [Advanced] tampilkan pesan error menggunakan elemen dengan class note-input__feedback--error. */}
        {this.formError && (
          <p className='note-input__feedback--error'>{this.state.formError}</p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid='note-input-form'
        >
          {/* TODO [Skilled] tampilkan sisa karakter secara dinamis ketika limit judul diterapkan */}
          <p
            className='note-input__title__char-limit'
            data-testid='note-input-title-remaining'
          ></p>
          {remainingChars < 10 ? (
            <p
              className='note-input__title__char-limit'
              data-testid='note-input-title-remaining'
              style={{ color: '#fcae05' }}
            >
              Sisa karakter: {remainingChars}
            </p>
          ) : (
            <p
              className='note-input__title__char-limit'
              data-testid='note-input-title-remaining'
            >
              Sisa karakter: {remainingChars}
            </p>
          )}

          <input
            className='note-input__title'
            type='text'
            placeholder='Ini adalah judul ...'
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            maxLength={50}
            required
            data-testid='note-input-title-field'
          />
          <textarea
            className='note-input__body'
            placeholder='Tuliskan catatanmu di sini ...'
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid='note-input-body-field'
          />
          <button type='submit' data-testid='note-input-submit-button'>
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
