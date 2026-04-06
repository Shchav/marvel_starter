import { Component } from 'react';
import MarvelService from '../../services/MarvelService';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import imageNotAvailable from '../../resources/img/image_not_available.jpg'

import './charList.scss';

class CharList extends Component {
    state = {
        charList: [],
        indexCharSelected: 1,
        limitChars: 9,
        loading: true,
        error: false
    }

    marvelService = new MarvelService();

    componentDidMount() {
        this.updateCharList();
    }

    updateCharList = () => {
        const { limitChars } = this.state;
        this.marvelService
            .getAllCharacters(limitChars)
            .then(this.onCharListLoaded)
            .catch(this.onError);
    }

    onCharListLoaded = (charList) => {
        this.setState({
            charList,
            loading: false
        });
    }

    onError = () => {
        this.setState({
            loading: false,
            error: true
        });
    }

    View = () => {
        return this.state.charList.map((item, index) => {
            const { id, name, thumbnail } = item;
            const { indexCharSelected } = this.state;
            const selectedClass = indexCharSelected == index ? 'char__item_selected' : null;
            return (
                <li
                    key={id}
                    onClick={() => this.props.onCharSelected(id)}
                    className={"char__item " + selectedClass}
                >
                    <img src={thumbnail} alt={name}
                        onError={(e) => {
                            e.target.style.objectFit = 'contain';
                            e.target.src = imageNotAvailable;
                        }}
                    />
                    <div className="char__name">{name}</div>
                </ li>
            )
        })
    }

    render() {
        const { loading, error } = this.state;

        const errorMessage = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;
        const content = !(loading || error) ? <this.View /> : null;

        return (
            <div className="char__list">
                <ul className="char__grid">
                    {errorMessage}
                    {spinner}
                    {content}
                </ul>
                <button className="button button__main button__long">
                    <div className="inner">load more</div>
                </button>
            </div>
        )
    }
}

export default CharList;