import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCards } from '../../store/cards-slice';
import './Cards.css';

const Cards = () => {
	const cards = useSelector((state) => state.cards.data);
	const status = useSelector((state) => state.cards.state);
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(fetchCards());
	}, []);
	if (status === 'loading') {
		return (
			<div
				style={{
					backgroundColor: 'black',
				}}
			>
				LOADING...
			</div>
		);
	}
	if (status === 'error') {
		return (
			<div
				style={{
					color: red,
				}}
			>
				{status}
			</div>
		);
	}
	return (
		<div className="container">
			{cards.map((item) => {
				return (
					<div className="card">
						<img
							src="https://images.meme-arsenal.com/b8690790badfaec32a70e0234a7de333.jpg"
							alt="{item.name}"
						/>
						<h2>{item.name}</h2>
						<p>Mail:{item.email}</p>
						<p>City:{item.address.city}</p>
					</div>
				);
			})}
		</div>
	);
};

export default Cards;
