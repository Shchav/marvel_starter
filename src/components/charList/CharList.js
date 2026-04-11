import { Component } from 'react';
import PropTypes from 'prop-types'

import MarvelService from '../../services/MarvelService';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import imageNotAvailable from '../../resources/img/image_not_available.jpg'

import './charList.scss';

class CharList extends Component {
    state = {
        charList: [],
        indexCharSelected: 1,
        // limitChars: 9,
        loading: true,
        error: false,
        newItemLoading: false,
        offset: 0,
        charEnded: false
    }

    marvelService = new MarvelService();

    componentDidMount() {
        this.updateCharList();
    }

    // onRequest = (offset) => {
    //     this.marvelService
    //         .getAllCharacters(limitChars)
    //         .then(this.onCharListLoaded)
    //         .catch(this.onError);
    // }

    onCharListLoading = () => {
        this.setState({
            newItemLoading: true
        })
    }

    updateCharList = (offset) => {
        // const { limitChars } = this.state;
        this.onCharListLoading();
        this.marvelService
            .getAllCharacters(offset)
            .then(this.onCharListLoaded)
            .catch(this.onError);
    }

    onCharListLoaded = (newCharList) => {
        let ended = false;
        if (newCharList.length < 3) {
            ended = true;
        }
        this.setState(({ offset, charList }) => ({
            charList: [...charList, ...newCharList],
            loading: false,
            newItemLoading: false,
            offset: offset + 3,
            charEnded: ended
        }));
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
        const { loading, error, offset, newItemLoading, charEnded } = this.state;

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
                <button
                    className="button button__main button__long"
                    disabled={newItemLoading}
                    style={{ 'display': charEnded ? 'none' : 'block' }}
                    onClick={() => this.updateCharList(offset)}
                >
                    <div className="inner">load more</div>
                </button>
            </div>
        )
    }
}

CharList.propTypes = {
    onCharSelected: PropTypes.func.isRequired
}

export default CharList;